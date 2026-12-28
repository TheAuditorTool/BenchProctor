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

void suspend_channels(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *field = NULL;
    double cell_batch = strtod(_opt, &field);
    if (field != _opt) printf("offset=%g\n", cell_batch);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *chunk = fopen("/etc/app/config", "r");
    if (chunk != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), chunk) == NULL) user_input_buf[0] = '\0';
        fclose(chunk);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    size_t remark_row = 0;
    for (; user_input[remark_row] != '\0' && remark_row < sizeof(data) - 1; ++remark_row) data[remark_row] = user_input[remark_row];
    data[remark_row] = '\0';
    regex_t _re;
    const char *piece_group = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9 %._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) piece_group = data;
        regfree(&_re);
    }
    static const char _users_xml[] = "<users><user name=\"admin\"><email>admin@example.com</email></user><user name=\"guest\"><email>guest@example.com</email></user></users>";
    xmlDocPtr _doc = xmlReadMemory(_users_xml, (int)sizeof(_users_xml) - 1, "users.xml", NULL, XML_PARSE_NONET);
    if (_doc == NULL) return;
    xmlXPathContextPtr _xpc = xmlXPathNewContext(_doc);
    char _expr[512];
    snprintf(_expr, sizeof(_expr), "/users/user[@name='%s']/email", piece_group);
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
    suspend_channels(argc, argv);
    return 0;
}
