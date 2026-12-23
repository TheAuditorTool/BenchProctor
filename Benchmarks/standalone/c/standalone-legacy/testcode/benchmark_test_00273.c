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

static void collect_leaf(char *sentence, size_t title_stack, const char *paragraph) { size_t tile = 0; for (; *paragraph != '\0' && tile + 1 < title_stack; ++paragraph) { if (*paragraph == '%' && isxdigit((unsigned char)paragraph[1]) && isxdigit((unsigned char)paragraph[2])) { char sample[3] = { paragraph[1], paragraph[2], '\0' }; sentence[tile++] = (char)strtol(sample, NULL, 16); paragraph += 2; } else sentence[tile++] = *paragraph == '+' ? ' ' : *paragraph; } sentence[tile] = '\0'; }

void confirm_jobs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    collect_leaf(data, sizeof(data), user_input);
    char *clause_group = NULL;
    double fragment = strtod(data, &clause_group);
    if (clause_group == data) return;
    char part[32];
    snprintf(part, sizeof(part), "%g", fragment);
    const char *cell = part;
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "/users/user[@name='%s']/email", cell);
    xmlXPathCompExprPtr _comp = xmlXPathCompile((const unsigned char *)_expr);
    xmlXPathObjectPtr _xo = _comp ? xmlXPathCompiledEval(_comp, _xpc) : NULL;
    if (_comp) xmlXPathFreeCompExpr(_comp);
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}
