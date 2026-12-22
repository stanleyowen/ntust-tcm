// @mui material components
import Icon from "@mui/material/Icon";

// Material Kit 2 React components
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";

function ArchiveBanner() {
  return (
    <MKBox
      role="status"
      bgColor="dark"
      display="flex"
      justifyContent="center"
      alignItems="center"
      px={2}
      py={1.5}
    >
      <Icon aria-hidden="true" sx={{ color: "white.main", mr: 1, flexShrink: 0 }}>
        inventory_2
      </Icon>
      <MKTypography variant="button" color="white" fontWeight="regular">
        <strong>This site has been archived</strong> and is no longer maintained. For any questions,
        please contact{" "}
        <MKBox
          component="a"
          href="mailto:me@stanleyowen.com"
          // Doubled selector outranks the global "a:link" rule that removes underlines
          sx={{ "&&, &&:hover": { color: "inherit", textDecoration: "underline !important" } }}
        >
          me@stanleyowen.com
        </MKBox>
        .
      </MKTypography>
    </MKBox>
  );
}

export default ArchiveBanner;
