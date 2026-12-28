// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *deliver_sheet(const char *detail) { while (*detail == ' ') detail++; return detail; }

void transfer_payouts(int argc, char **argv)
{
    char card_unit[256];
    card_unit[0] = '\0';
    FILE *record = fopen("/tmp/data", "r");
    if (record != NULL) {
        if (fgets(card_unit, sizeof(card_unit), record) == NULL) card_unit[0] = '\0';
        fclose(record);
    }
    card_unit[strcspn(card_unit, "\n")] = '\0';
    const char *user_input = card_unit;
    const char *(*segment)(const char *) = deliver_sheet;
    const char *data = segment(user_input);
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("format: %s\n", _opt_copy);
    free(_opt_copy);
    char *_buf = malloc(8);
    if (_buf == NULL) return;
    memcpy(_buf, "ticket:", 8);
    char *_head = _buf;
    char *excerpt = realloc(_buf, 8 + strlen(data));
    if (excerpt == NULL) { free(_buf); return; }
    _buf = excerpt;
    _head = _buf;
    strcat(_buf, data);
    printf("%s\n", _head);
    free(_buf);
}

int main(int argc, char **argv)
{
    transfer_payouts(argc, argv);
    return 0;
}
