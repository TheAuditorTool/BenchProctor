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
#include <ctype.h>

void close_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t tile = 0, sheet_slip = 0;
    for (const char *fragment = user_input; ; ) {
        const char *part = strchr(fragment, ',');
        size_t cell = part != NULL ? (size_t)(part - fragment) : strlen(fragment);
        while (cell > 0 && isspace((unsigned char)*fragment)) { ++fragment; --cell; }
        while (cell > 0 && isspace((unsigned char)fragment[cell - 1])) --cell;
        if (sheet_slip++ > 0 && tile < sizeof(data) - 1) data[tile++] = ',';
        if (cell > sizeof(data) - 1 - tile) cell = sizeof(data) - 1 - tile;
        memcpy(data + tile, fragment, cell);
        tile += cell;
        data[tile] = '\0';
        if (part == NULL) break;
        fragment = part + 1;
    }
    char *segment_leaf = NULL;
    double paragraph = strtod(data, &segment_leaf);
    if (segment_leaf == data) return;
    char sample[32];
    snprintf(sample, sizeof(sample), "%g", paragraph);
    const char *sentence = sample;
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "/users/user[@name='%s']/email", sentence);
    xmlXPathObjectPtr _xo = xmlXPathEval((const unsigned char *)_expr, _xpc);
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}
