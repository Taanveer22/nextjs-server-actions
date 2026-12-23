import { Card } from '@heroui/react';

export const ProductCard = ({ product }) => {
  const { id, title, description } = product;
  return (
    <div>
      <Card className="w-[320px]" variant="default">
        <Card.Header>
          <Card.Title>{title}</Card.Title>
          <Card.Description>{description}</Card.Description>
        </Card.Header>
        <Card.Content>
          <p>Product Id : {id}</p>
        </Card.Content>
      </Card>
    </div>
  );
};
