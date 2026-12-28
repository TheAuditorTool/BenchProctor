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

void update_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *draft = fopen("/tmp/data", "r");
    if (draft != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), draft) == NULL) user_input_buf[0] = '\0';
        fclose(draft);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    size_t excerpt_tile = 0;
    for (; user_input[excerpt_tile] != '\0' && excerpt_tile < sizeof(data) - 1; ++excerpt_tile) data[excerpt_tile] = user_input[excerpt_tile];
    data[excerpt_tile] = '\0';
    char *tile = NULL;
    double detail = strtod(data, &tile);
    if (tile == data) return;
    char field_entry[32];
    snprintf(field_entry, sizeof(field_entry), "%g", detail);
    const char *snapshot_field = field_entry;
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "/users/user[@name='%s']/email", snapshot_field);
    xmlXPathObjectPtr _xo = xmlXPathEvalExpression((const unsigned char *)_expr, _xpc);
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}

int main(int argc, char **argv)
{
    update_periods(argc, argv);
    return 0;
}
