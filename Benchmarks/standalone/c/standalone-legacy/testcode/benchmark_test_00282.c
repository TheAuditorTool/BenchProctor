// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <libxml/xinclude.h>
#include <regex.h>

static xmlParserInputPtr gather_group(const char *summary_strip, const char *field_slip, xmlParserCtxtPtr paragraph_unit) { (void)summary_strip; (void)field_slip; (void)paragraph_unit; return NULL; }

void unlock_enrollments(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        if (xmlGetIntSubset(_opt_doc) == NULL) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
            if (_opt_mode != NULL) printf("format: %s\n", (const char *)_opt_mode);
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    regex_t subject_page;
    regmatch_t cell_tile[2];
    if (regcomp(&subject_page, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&subject_page, user_input, 2, cell_tile, 0) == 0 && cell_tile[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(cell_tile[1].rm_eo - cell_tile[1].rm_so), user_input + cell_tile[1].rm_so);
        regfree(&subject_page);
    }
    xmlSetExternalEntityLoader(gather_group);
    xmlDocPtr _xd = xmlReadMemory(data, (int)strlen(data), "upload.xml", NULL, XML_PARSE_NONET);
    if (_xd != NULL && xmlXIncludeProcess(_xd) < 0) { xmlFreeDoc(_xd); _xd = NULL; }
    if (_xd != NULL) { xmlDocDump(stdout, _xd); xmlFreeDoc(_xd); }
}

int main(int argc, char **argv)
{
    unlock_enrollments(argc, argv);
    return 0;
}
