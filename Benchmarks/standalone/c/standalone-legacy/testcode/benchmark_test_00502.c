// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <ctype.h>

static void prepare_strip(char *record, size_t extent_group, const char *record_item) { size_t card_record = 0; for (; *record_item != '\0' && card_record + 1 < extent_group; ++record_item) { if (*record_item == '%' && isxdigit((unsigned char)record_item[1]) && isxdigit((unsigned char)record_item[2])) { char sheet_batch[3] = { record_item[1], record_item[2], '\0' }; record[card_record++] = (char)strtol(sheet_batch, NULL, 16); record_item += 2; } else record[card_record++] = *record_item == '+' ? ' ' : *record_item; } record[card_record] = '\0'; }

void review_terms(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    prepare_strip(data, sizeof(data), user_input);
    if (strncmp(data, "true", 4) != 0 && strncmp(data, "false", 5) != 0) return;
    const char *section_sheet = strncmp(data, "true", 4) == 0 ? "true" : "false";
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        char _entry[600];
        int _elen = snprintf(_entry, sizeof(_entry), "login attempt user=%s\n", section_sheet);
        if (_elen > 0 && (size_t)_elen < sizeof(_entry) && write(_audit, _entry, (size_t)_elen) < 0) perror("audit log");
        close(_audit);
    }
}

int main(int argc, char **argv)
{
    review_terms(argc, argv);
    return 0;
}
