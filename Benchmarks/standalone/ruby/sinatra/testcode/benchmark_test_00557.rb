# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ArchivePledges < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post Mustermann.new("/pledges/archive") do
    user_input = request.body.read
    sentence_tile = []
    user_input.to_s.split(',', -1).each { |snapshot_card| sentence_tile << snapshot_card.strip }
    data = sentence_tile.join(',')
    title_field = Float(data, exception: false).to_s
    $stderr.puts("action=" + title_field.to_s)
    content_type :json
    JSON.generate({ logged: true })
  end
end
