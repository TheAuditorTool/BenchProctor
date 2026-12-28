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

void list_leads(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char *page = NULL;
    double portion_extent = strtod(_opt, &page);
    if (page != _opt) printf("showing client %g\n", portion_extent);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long detail = 0;
    const char *draft = getenv("CONTENT_LENGTH");
    if (draft != NULL) detail = strtol(draft, NULL, 10);
    if (detail > 0) {
        size_t clause = (size_t)detail < sizeof(user_input_buf) - 1 ? (size_t)detail : sizeof(user_input_buf) - 1;
        size_t row_field = fread(user_input_buf, 1, clause, stdin);
        user_input_buf[row_field] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = c_passthrough(user_input);
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "/users/user[@name='%s']/email", data);
    xmlXPathObjectPtr _xo = xmlXPathEval((const unsigned char *)_expr, _xpc);
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}

int main(int argc, char **argv)
{
    list_leads(argc, argv);
    return 0;
}
