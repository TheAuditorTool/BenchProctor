// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>
#include <ctype.h>

void rate_shifts(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t field = 0, listing_part = 0;
    for (const char *passage = user_input; ; ) {
        const char *quote = strchr(passage, ',');
        size_t clause = quote != NULL ? (size_t)(quote - passage) : strlen(passage);
        while (clause > 0 && isspace((unsigned char)*passage)) { ++passage; --clause; }
        while (clause > 0 && isspace((unsigned char)passage[clause - 1])) --clause;
        if (listing_part++ > 0 && field < sizeof(data) - 1) data[field++] = ',';
        if (clause > sizeof(data) - 1 - field) clause = sizeof(data) - 1 - field;
        memcpy(data + field, passage, clause);
        field += clause;
        data[field] = '\0';
        if (quote == NULL) break;
        passage = quote + 1;
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    printf("%s", _opt);
    printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data);
    closelog();
}

int main(int argc, char **argv)
{
    rate_shifts(argc, argv);
    return 0;
}
