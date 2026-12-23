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

void notify_units(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    char *fragment = NULL;
    double fragment_group = strtod(_opt, &fragment);
    if (fragment != _opt) printf("length: %g\n", fragment_group);
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *tile = data; *tile; ++tile) if (*tile == '\t') *tile = ' ';
    if (strncmp(data, "true", 4) != 0 && strncmp(data, "false", 5) != 0) return;
    const char *paragraph = strncmp(data, "true", 4) == 0 ? "true" : "false";
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "user[@name='%s']/email", paragraph);
    xmlNodePtr _root = xmlDocGetRootElement(_doc);
    xmlXPathObjectPtr _xo = _root != NULL ? xmlXPathNodeEval(_root, (const unsigned char *)_expr, _xpc) : NULL;
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}
