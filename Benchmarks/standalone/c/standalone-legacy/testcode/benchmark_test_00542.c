// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void restore_discounts(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    size_t passage = 0, column_line = 0;
    for (const char *sample = user_input; ; ) {
        const char *title = strchr(sample, ',');
        size_t draft = title != NULL ? (size_t)(title - sample) : strlen(sample);
        while (draft > 0 && isspace((unsigned char)*sample)) { ++sample; --draft; }
        while (draft > 0 && isspace((unsigned char)sample[draft - 1])) --draft;
        if (column_line++ > 0 && passage < sizeof(data) - 1) data[passage++] = ',';
        if (draft > sizeof(data) - 1 - passage) draft = sizeof(data) - 1 - passage;
        memcpy(data + passage, sample, draft);
        passage += draft;
        data[passage] = '\0';
        if (title == NULL) break;
        sample = title + 1;
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("showing view %s\n", _opt_text);
    char *_dst = malloc(16);
    if (_dst) { strcpy(_dst, data); printf("%s\n", _dst); free(_dst); }
}

int main(int argc, char **argv)
{
    restore_discounts(argc, argv);
    return 0;
}
