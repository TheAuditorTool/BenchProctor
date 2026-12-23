// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void publish_expenses(int argc, char **argv)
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
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = (argc > 2) ? argv[2] : "";
    printf("%s", _opt);
    printf("\n");
    char sheet[512];
    size_t caption_extent = 0;
    for (const char *excerpt = data; *excerpt != '\0' && caption_extent + 2 < sizeof(sheet); ++excerpt) { if (*excerpt == '%') sheet[caption_extent++] = '%'; sheet[caption_extent++] = *excerpt; }
    sheet[caption_extent] = '\0';
    printf(sheet);
    printf("\n");
}
