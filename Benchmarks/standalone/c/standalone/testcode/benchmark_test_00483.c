// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <libxml/xpath.h>
#include <regex.h>

void restore_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *draft = fopen("/etc/app/config", "r");
    if (draft != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), draft) == NULL) user_input_buf[0] = '\0';
        fclose(draft);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t detail_piece;
    regmatch_t slot_tile[2];
    if (regcomp(&detail_piece, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&detail_piece, user_input, 2, slot_tile, 0) == 0 && slot_tile[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(slot_tile[1].rm_eo - slot_tile[1].rm_so), user_input + slot_tile[1].rm_so);
        regfree(&detail_piece);
    }
    if (strncmp(data, "true", 4) != 0 && strncmp(data, "false", 5) != 0) return;
    const char *note_entry = strncmp(data, "true", 4) == 0 ? "true" : "false";
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "user[@name='%s']/email", note_entry);
    xmlNodePtr _root = xmlDocGetRootElement(_doc);
    xmlXPathObjectPtr _xo = _root != NULL ? xmlXPathNodeEval(_root, (const unsigned char *)_expr, _xpc) : NULL;
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}

int main(int argc, char **argv)
{
    restore_periods(argc, argv);
    return 0;
}
