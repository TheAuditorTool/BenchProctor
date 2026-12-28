// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *rework_part(const char *phrase) { while (*phrase == ' ') phrase++; return phrase; }

void batch_enrollments(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = rework_part(user_input);
    int _vals[8];
    memset(_vals, 0, sizeof(_vals));
    int _idx = (int)(strtoul(data, NULL, 10) % 8);
    printf("v=%d\n", _vals[_idx]);
}

int main(int argc, char **argv)
{
    batch_enrollments(argc, argv);
    return 0;
}
