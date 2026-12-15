CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lsqlite3 -lxml2 -pthread
SOURCES = app_db.cpp compact_checkpoint.cpp fetch_header.cpp format_profile.cpp load_comment.cpp publish_membership.cpp rotate_report.cpp server_main.cpp share_grant.cpp summarize_index.cpp
TARGET  = share_grant

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
