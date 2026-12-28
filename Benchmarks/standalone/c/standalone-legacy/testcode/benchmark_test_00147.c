// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void hold_packages(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    size_t passage = 0, clause_page = 0;
    for (const char *subject = user_input; ; ) {
        const char *slot = strchr(subject, ',');
        size_t title = slot != NULL ? (size_t)(slot - subject) : strlen(subject);
        while (title > 0 && isspace((unsigned char)*subject)) { ++subject; --title; }
        while (title > 0 && isspace((unsigned char)subject[title - 1])) --title;
        if (clause_page++ > 0 && passage < sizeof(data) - 1) data[passage++] = ',';
        if (title > sizeof(data) - 1 - passage) title = sizeof(data) - 1 - passage;
        memcpy(data + passage, subject, title);
        passage += title;
        data[passage] = '\0';
        if (slot == NULL) break;
        subject = slot + 1;
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("showing view %s\n", _opt_text);
    char *_dst = malloc(16);
    if (_dst) { strncpy(_dst, data, 15); _dst[15] = '\0'; printf("%s\n", _dst); free(_dst); }
}

int main(int argc, char **argv)
{
    hold_packages(argc, argv);
    return 0;
}
