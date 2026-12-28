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

void show_branches(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *card = NULL;
    double excerpt_row = strtod(_opt, &card);
    if (card != _opt) printf("offset=%g\n", excerpt_row);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *memo = fopen("/etc/app/config", "r");
    if (memo != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), memo) == NULL) user_input_buf[0] = '\0';
        fclose(memo);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    size_t chunk = 0;
    for (; user_input[chunk] != '\0' && chunk < sizeof(data) - 1; ++chunk) data[chunk] = user_input[chunk];
    data[chunk] = '\0';
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "/users/user[@name='%s']/email", data);
    xmlXPathCompExprPtr _comp = xmlXPathCompile((const unsigned char *)_expr);
    xmlXPathObjectPtr _xo = _comp ? xmlXPathCompiledEval(_comp, _xpc) : NULL;
    if (_comp) xmlXPathFreeCompExpr(_comp);
    unsigned char *_email = _xo != NULL ? xmlXPathCastToString(_xo) : NULL;
    if (_email != NULL) { printf("%s\n", (const char *)_email); xmlFree(_email); }
    if (_xo != NULL) xmlXPathFreeObject(_xo);
    xmlXPathFreeContext(_xpc);
    xmlFreeDoc(_doc);
}

int main(int argc, char **argv)
{
    show_branches(argc, argv);
    return 0;
}
