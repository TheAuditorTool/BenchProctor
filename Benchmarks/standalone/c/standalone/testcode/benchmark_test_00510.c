// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void batch_promotions(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    printf("%s", _opt);
    printf("\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char _msg[256];
    static const char *const quote[] = { "Notice: %s", "Hinweis: %s" };
    const char *summary_leaf = getenv("APP_LOCALE");
    const char *excerpt = quote[summary_leaf != NULL && strncmp(summary_leaf, "de", 2) == 0];
    snprintf(_msg, sizeof(_msg), excerpt, data);
    puts(_msg);
}

int main(int argc, char **argv)
{
    batch_promotions(argc, argv);
    return 0;
}
