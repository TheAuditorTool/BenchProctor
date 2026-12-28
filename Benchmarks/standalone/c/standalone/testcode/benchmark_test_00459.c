// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void suspend_budgets(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512] = "";
    size_t part = 0, phrase_line = 0;
    for (const char *draft = user_input; ; ) {
        const char *phrase = strchr(draft, ',');
        size_t column = phrase != NULL ? (size_t)(phrase - draft) : strlen(draft);
        while (column > 0 && isspace((unsigned char)*draft)) { ++draft; --column; }
        while (column > 0 && isspace((unsigned char)draft[column - 1])) --column;
        if (phrase_line++ > 0 && part < sizeof(data) - 1) data[part++] = ',';
        if (column > sizeof(data) - 1 - part) column = sizeof(data) - 1 - part;
        memcpy(data + part, draft, column);
        part += column;
        data[part] = '\0';
        if (phrase == NULL) break;
        draft = phrase + 1;
    }
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    if (_span > sizeof(_buf)) return;
    unsigned int _sum = 0;
    for (size_t _k = 0; _k < _span; _k++) _sum += (unsigned char)_buf[_k];
    printf("%u\n", _sum);
}

int main(int argc, char **argv)
{
    suspend_budgets(argc, argv);
    return 0;
}
