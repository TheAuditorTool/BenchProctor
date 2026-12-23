// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void activate_packages(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[4097];
    size_t panel = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, panel);
    data[panel] = '\0';
    char portion_entry[600];
    size_t field = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') portion_entry[field++] = '\'';
    for (const char *strip = data; *strip && field < sizeof(portion_entry) - 2; ++strip) {
        if (*strip == '"') portion_entry[field++] = '"';
        portion_entry[field++] = *strip;
    }
    portion_entry[field] = '\0';
    char _row[640];
    snprintf(_row, sizeof(_row), "\"%s\",exported\n", portion_entry);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}
