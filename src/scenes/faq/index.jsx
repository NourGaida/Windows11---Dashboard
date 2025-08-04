import { Box, useTheme } from "@mui/material";
import Header from "../../components/Header";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { tokens } from "../../theme";

const FAQ = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <Box m="20px">
      <Header title="FAQ" subtitle="Post-Migration Frequently Asked Questions" />

      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            How do I report issues after the migration?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            If you encounter any problems, please contact the IT support team via the helpdesk portal or email immediately.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            What should I do if some applications are not working properly?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Some applications may require updates or reinstallation. Check the approved software list and reach out to support if issues persist.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            How do I access my files and data after migration?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            All your files should have been migrated to the new system. If you cannot find specific data, please notify the migration team immediately.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            Will my user credentials or passwords change after migration?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Your login credentials remain the same unless otherwise notified. For any password reset requests, use the standard password recovery procedure.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            Who can I contact for further help or training on the new system?
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Training sessions and user guides are available on the intranet. For personalized help, contact the IT support team or your department’s migration coordinator.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};

export default FAQ;
