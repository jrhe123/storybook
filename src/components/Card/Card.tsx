import React from "react";
import {
  Card as MuiCard,
  CardProps as MuiCardProps,
  CardHeader,
  CardContent,
  CardActions,
} from "@mui/material";

export interface CardProps extends Omit<MuiCardProps, "title"> {
  title?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  title,
  children,
  actions,
  ...props
}) => {
  return (
    <MuiCard {...props}>
      {title && <CardHeader title={title} />}
      <CardContent>{children}</CardContent>
      {actions && <CardActions>{actions}</CardActions>}
    </MuiCard>
  );
};
