CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = export_bundle.cpp flag_evaluate.cpp load_flag.cpp prune_snapshot.cpp publish_roster.cpp server_main.cpp summarize_bundle.cpp summarize_index.cpp
TARGET  = flag_evaluate

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
