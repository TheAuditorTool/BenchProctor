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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void estimate_vehicles(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *record = NULL;
    double sentence_group = strtod(_opt, &record);
    if (record != _opt) printf("showing offset %g\n", sentence_group);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *(*draft)(const char *) = c_passthrough;
    const char *data = draft(user_input);
    char *page_block = NULL;
    double strip_sheet = strtod(data, &page_block);
    if (page_block == data) return;
    char remark_page[32];
    snprintf(remark_page, sizeof(remark_page), "%g", strip_sheet);
    const char *segment_row = remark_page;
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "user[@name='%s']/email", segment_row);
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
    estimate_vehicles(argc, argv);
    return 0;
}
