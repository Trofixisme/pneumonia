import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { HugeiconsIcon } from "@hugeicons/react"
import {UnfoldMoreIcon, LogoutIcon, Add01Icon} from "@hugeicons/core-free-icons"
import {authClient} from "@/lib/auth-client";
import {Button} from "@/components/ui/button";
import {
  Dialog, DialogClose,
  DialogContent,
  DialogDescription, DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {type FormEvent, useEffect, useState} from "react";
import {Field, FieldGroup, FieldLabel} from "@/components/ui/field";
import {Input} from "@/components/ui/input";
import makeAPatient from "@/app/api/patient/patients";
import {toast} from "@/components/ui/toast";

export function NavUser() {

  const { isMobile } = useSidebar()
  const [ isLogoutDialogOpen, setIsLogoutDialogOpen ] = useState<boolean>(false)
  const [ isCreatePatientDialogOpen, setIsCreatePatientDialogOpen ] = useState<boolean>(false)

  const user = authClient.useSession().data?.user

  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsPending(true);

    const formData = new FormData(event.currentTarget);
    const firstName = formData.get("name");
    const lastName = formData.get("last-name");
    const tel = formData.get("tel");

    const newPatient = {
        firstName: firstName!.toString(),
        lastName: lastName!.toString(),
        phone: tel!.toString(),
      }

    await makeAPatient({
        patient: newPatient,
      }).catch((err) => {
        setError(err.message);
      }).finally(() => {
        setIsPending(false);
    }).then((error) => {

      if (error) {
        setError(error.message);
      } else {

        setIsCreatePatientDialogOpen(false);
        toast.add({

          type: "success",
          title: "Patient Added Successfully!",
          description: "Added to the database and is accessible through your sidebar.",
        })
      }
      })
  }

  return (
      <>
        <SidebarMenu className="p-2">
          <SidebarMenuItem className="flex flex-col gap-2">
            <SidebarMenu>
              <SidebarMenuItem>
                  <DropdownMenu>
                    <DropdownMenuTrigger render={<Button variant="default" className="flex w-full">
                      <HugeiconsIcon icon={Add01Icon} strokeWidth={2}/>
                      Add
                    </Button>}>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-fit">
                      <DropdownMenuItem className="w-full" onClick={() => {
                        setIsCreatePatientDialogOpen(true)
                      }}>Add a patient</DropdownMenuItem>
                      {/*<DropdownMenuItem className="w-full">Add a scan</DropdownMenuItem>*/}
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Dialog open={isCreatePatientDialogOpen} onOpenChange={() => setIsCreatePatientDialogOpen(!isCreatePatientDialogOpen)}>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add a New Patient</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleSubmit}>
                        <FieldGroup className="gap-5">
                          <Field>
                            <div className="flex gap-4">
                              <Field className="gap-2">
                                <FieldLabel htmlFor="name">Patient&#39;s First Name</FieldLabel>
                                <Input
                                    id="name"
                                    name="name"
                                    autoComplete="name"
                                    placeholder="Your Patient's Name"
                                    required />
                              </Field>
                              <Field className="gap-2">
                                <FieldLabel htmlFor="last-name">Patient&#39;s Last Name</FieldLabel>
                                <Input
                                    id="last-name"
                                    name="last-name"
                                    autoComplete="family-name"
                                    placeholder="Your Patient's Name"
                                    required />
                              </Field>
                            </div>
                            <Field className="gap-2">
                              <FieldLabel htmlFor="tel">Phone Number</FieldLabel>
                              <Input
                                  id="tel"
                                  name="tel"
                                  autoComplete="tel"
                                  type="tel"
                                  placeholder="+20 0123 456 7890"
                              />
                            </Field>
                          </Field>
                          <DialogFooter className="flex flex-col">
                            {error &&
                                <div className="p-3 w-full shadow-sm max-w-md bg-red-400 rounded-full">
                                  <p role="alert" className="text-sm text-white">{error}</p>
                                </div>
                            }
                            <div className="flex flex-row gap-3">
                              <DialogClose render={<Button variant="secondary">Cancel</Button>}/>
                              {
                                isPending ? <Button variant="default" className="bg-black/40">Loading...</Button>
                                    :
                                    <Button variant="default" type="submit">Create</Button>
                              }
                            </div>
                          </DialogFooter>
                        </FieldGroup>
                      </form>
                    </DialogContent>
                  </Dialog>
              </SidebarMenuItem>
            </SidebarMenu>
            <SidebarMenu>
              <SidebarMenuItem>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <SidebarMenuButton size="lg" className="aria-expanded:bg-muted" />
                    }
                  >
                    <Avatar>
                      <AvatarImage src={'public/person-crop-circle.svg'} alt={user?.name} />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-bold capitalize">{user?.name}</span>
                      <span className="truncate text-xs">{user?.email}</span>
                    </div>
                    <HugeiconsIcon icon={UnfoldMoreIcon} strokeWidth={2} className="ml-auto size-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-fit"
                    side={isMobile ? "bottom" : "right"}
                    align="start"
                    sideOffset={0}
                  >
                    <DropdownMenuItem onClick={() => {
                      setIsLogoutDialogOpen(!isLogoutDialogOpen)
                      // authClient.signOut().then(() => {
                      //   location.reload()
                      // })
                    }}>

                      <HugeiconsIcon icon={LogoutIcon} strokeWidth={2} color={"red"} />
                      <p className="text-red-500">Log out</p>
                    </DropdownMenuItem>

                  </DropdownMenuContent>
                  <Dialog open={isLogoutDialogOpen} onOpenChange={() => setIsLogoutDialogOpen(!isLogoutDialogOpen)}>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Log out?</DialogTitle>
                        <DialogDescription>
                          Are you sure you want to log out?
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter className="flex">
                          <DialogClose render={
                                          <Button variant="secondary">Cancel</Button>
                                       }/>
                          <DialogClose render={
                                          <Button variant="destructive" className="" onClick={() => {
                                           authClient.signOut().then(() => {
                                             location.reload()
                                           })
                                         }}>Log Out</Button>
                                       }/>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </DropdownMenu>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </>
  )
}
