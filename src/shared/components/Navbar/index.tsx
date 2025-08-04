import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Avatar, Box, Chip } from "@mui/material";
import {
  Cottage,
  Flight,
  LocalHotel,
  Luggage,
  Menu,
  TravelExplore,
} from "@mui/icons-material";

const NavItems = [
  { id: "travel", label: "Travel", icon: Luggage },
  {
    id: "explore",
    label: "Explore",
    icon: TravelExplore,
  },
  {
    id: "flights",
    label: "Flights",
    icon: Flight,
  },
  { id: "hotel", label: "Hotels", icon: LocalHotel },
  {
    id: "rent",
    label: "Vacation Rentals",
    icon: Cottage,
  },
];

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <Box
      width={"100%"}
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      paddingInline={2}
      paddingY={2}
      borderBottom="1px solid #5f6368"
    >
      <Box display="flex" alignItems="center" gap={2}>
        <Menu />
        <NavLink
          to="/"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            marginTop: "4px",
          }}
        >
          <img
            src="https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_light_clr_74x24px.svg"
            alt="Google logo"
          />
        </NavLink>
        <Box sx={{ display: { md: "flex", sm: "none", xs: "none" }, gap: -1 }}>
          {NavItems.map((item) => {
            const isActive = currentPath.includes(item.id);
            const IconComponent = item.icon;

            return (
              <Chip
                key={item.id}
                onClick={() => navigate(`/${item.id}`)}
                icon={
                  <IconComponent
                    color={isActive ? "primary" : "inherit"}
                    fontSize="small"
                  />
                }
                label={item.label}
                variant="outlined"
                sx={{
                  marginLeft: "14px",
                  padding: "18px 10px 18px 10px",
                  backgroundColor: isActive ? "#394457" : "transparent",
                  borderColor: isActive ? "#394457" : "#5f6368",
                  color: isActive ? "#8ab4f8" : "",
                  borderRadius: "50px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              />
            );
          })}
        </Box>
      </Box>
      <Box paddingRight={1}>
        <Avatar
          alt="Avatar"
          src="https://avatars.githubusercontent.com/u/53585453?v=4"
          sx={{ width: 34, height: 34 }}
        />
      </Box>
    </Box>
  );
};
