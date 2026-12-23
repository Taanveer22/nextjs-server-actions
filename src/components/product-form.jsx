'use client';

import { CirclePlus } from '@gravity-ui/icons';
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  ListBox,
  Modal,
  Select,
  Surface,
  TextField,
  useOverlayState,
} from '@heroui/react';

export const ProductForm = ({ createProductAction }) => {
  const state = useOverlayState();

  return (
    <Modal state={state}>
      <Button variant="secondary">Create Product Form</Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                <CirclePlus className="size-5" />
              </Modal.Icon>
              <Modal.Heading>Create Product</Modal.Heading>
              <p className="mt-1.5 text-sm leading-5 text-muted">
                Fill out the form below and we ll get back to you. The modal adapts automatically
                when the keyboard appears on mobile.
              </p>
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <Form
                  className="flex flex-col gap-4"
                  id="product-form"
                  action={createProductAction}
                >
                  {/* ================ title ============ */}

                  <TextField
                    isRequired
                    className="w-full"
                    name="title"
                    type="text"
                    variant="secondary"
                    minLength={5}
                    maxLength={18}
                    validate={(value) => {
                      if (value.length < 6) {
                        return 'Title must be at least 6 characters';
                      }
                      if (value.length > 18) {
                        return 'Title must not be more than 18 characters';
                      }
                      return null;
                    }}
                  >
                    <Label>Title</Label>
                    <Input placeholder="Enter title" />
                    <FieldError></FieldError>
                  </TextField>

                  {/* ================ description ============ */}

                  <TextField
                    isRequired
                    className="w-full"
                    name="description"
                    type="text"
                    variant="secondary"
                  >
                    <Label>Description</Label>
                    <Input placeholder="Enter description" />
                  </TextField>

                  {/* ================ category ============ */}

                  <Select
                    isRequired
                    className="w-full"
                    name="category"
                    placeholder="Select one"
                    variant="secondary"
                  >
                    <Label>Category</Label>
                    <Select.Trigger>
                      <Select.Value />
                      <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover>
                      <ListBox>
                        <ListBox.Item id="Accessories" textValue="Accessories">
                          Accessories
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="Electronics" textValue="Electronics">
                          Electronics
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      </ListBox>
                    </Select.Popover>
                  </Select>

                  {/* ================ stock ============ */}
                  <Select
                    isRequired
                    className="w-full"
                    name="stock"
                    placeholder="Select one"
                    variant="secondary"
                  >
                    <Label>Stock</Label>
                    <Select.Trigger>
                      <Select.Value />
                      <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover>
                      <ListBox>
                        <ListBox.Item id="yes" textValue="yes">
                          yes
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                        <ListBox.Item id="no" textValue="no">
                          no
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      </ListBox>
                    </Select.Popover>
                  </Select>
                  <Modal.Footer>
                    <Button slot="close" variant="secondary" type="button">
                      Cancel
                    </Button>
                    <Button slot="close" form="product-form" type="submit">
                      Create Product
                    </Button>
                  </Modal.Footer>
                </Form>
              </Surface>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};
