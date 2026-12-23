CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp export_header.cpp fetch_workspace.cpp load_report.cpp merge_record.cpp presence_track.cpp render_comment.cpp resolve_workspace.cpp server_main.cpp summarize_digest.cpp
TARGET  = presence_track

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
