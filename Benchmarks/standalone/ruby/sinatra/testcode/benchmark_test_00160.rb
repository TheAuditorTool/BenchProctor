# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class TallyFleets < Sinatra::Base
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
  post Mustermann.new("/fleets/tally") do
    user_input = request.cookies["session_token"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    card = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case card
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (request.env["HTTP_X_SCALE"] || "1").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    note_row = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    Object.new.instance_eval(note_row.to_s)
    content_type :json
    JSON.generate({ status: "ok", scale: peer_parsed_num })
  end
end
