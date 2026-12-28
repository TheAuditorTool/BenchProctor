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

void create_shipments(int argc, char **argv)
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
    size_t outline = 0, remark_tile = 0;
    for (const char *segment = user_input; ; ) {
        const char *quote = strchr(segment, ',');
        size_t remark_part = quote != NULL ? (size_t)(quote - segment) : strlen(segment);
        while (remark_part > 0 && isspace((unsigned char)*segment)) { ++segment; --remark_part; }
        while (remark_part > 0 && isspace((unsigned char)segment[remark_part - 1])) --remark_part;
        if (remark_tile++ > 0 && outline < sizeof(data) - 1) data[outline++] = ',';
        if (remark_part > sizeof(data) - 1 - outline) remark_part = sizeof(data) - 1 - outline;
        memcpy(data + outline, segment, remark_part);
        outline += remark_part;
        data[outline] = '\0';
        if (quote == NULL) break;
        segment = quote + 1;
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    printf("%s", _opt);
    printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    char element_extent[512];
    size_t record_slip = 0;
    for (const char *passage_row = data; *passage_row != '\0' && record_slip + 2 < sizeof(element_extent); ++passage_row) { if (*passage_row == '%') element_extent[record_slip++] = '%'; element_extent[record_slip++] = *passage_row; }
    element_extent[record_slip] = '\0';
    syslog(LOG_NOTICE, element_extent);
    closelog();
}

int main(int argc, char **argv)
{
    create_shipments(argc, argv);
    return 0;
}
