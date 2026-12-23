CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = audit_summary.cpp build_bundle.cpp comment_post.cpp enrich_threshold.cpp load_record.cpp prune_comment.cpp render_index.cpp server_main.cpp summarize_workspace.cpp
TARGET  = comment_post

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
