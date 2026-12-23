CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lrabbitmq -lsqlite3 -pthread
SOURCES = annotate_manifest.cpp app_db.cpp compact_header.cpp format_comment.cpp merge_digest.cpp server_main.cpp share_grant.cpp verify_header.cpp verify_profile.cpp
TARGET  = share_grant

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
