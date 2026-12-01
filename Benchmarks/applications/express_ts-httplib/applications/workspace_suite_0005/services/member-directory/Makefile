CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp enrich_membership.cpp fetch_checkpoint.cpp httplib_impl.cpp member_invite.cpp normalize_config.cpp prune_window.cpp publish_checkpoint.cpp render_window.cpp server_main.cpp summarize_index.cpp
TARGET  = member_invite

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
