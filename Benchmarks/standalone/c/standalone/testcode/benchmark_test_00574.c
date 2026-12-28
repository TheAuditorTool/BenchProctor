// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void rate_contracts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    const char *detail = _opt;
    if (strcmp(_opt, "/usr/bin/less") != 0 && strcmp(_opt, "/usr/bin/more") != 0) detail = "/usr/bin/less";
    printf("pager=%s\n", detail);
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    fflush(stdout);
    char sentence_part[512];
    snprintf(sentence_part, sizeof(sentence_part), "ls -- %s", data);
    system(sentence_part);
}

int main(int argc, char **argv)
{
    rate_contracts(argc, argv);
    return 0;
}
