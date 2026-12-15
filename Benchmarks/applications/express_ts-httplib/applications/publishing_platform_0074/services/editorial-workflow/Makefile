CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = editorial_review.cpp fetch_profile.cpp load_revision.cpp normalize_profile.cpp normalize_roster.cpp prune_roster.cpp resolve_roster.cpp server_main.cpp
TARGET  = editorial_review

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
