CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = compact_comment.cpp enrich_membership.cpp export_profile.cpp normalize_roster.cpp presence_track.cpp prune_threshold.cpp reconcile_summary.cpp server_main.cpp verify_membership.cpp
TARGET  = presence_track

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
