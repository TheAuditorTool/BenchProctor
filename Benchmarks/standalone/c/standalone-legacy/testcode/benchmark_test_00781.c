// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <spawn.h>
#include <sys/wait.h>

void schedule_categories(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    const char *text = _opt;
    if (strcmp(_opt, "/usr/bin/less") != 0 && strcmp(_opt, "/usr/bin/more") != 0) text = "/usr/bin/less";
    printf("pager: %s\n", text);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    fflush(stdout);
    char listing_strip[512];
    snprintf(listing_strip, sizeof(listing_strip), "id -nG -- %s", user_input);
    char *const _sp_argv[] = { "sh", "-c", listing_strip, NULL };
    char *const _sp_env[] = { NULL };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", NULL, NULL, _sp_argv, _sp_env) == 0) waitpid(_pid, NULL, 0);
}
