# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ListWarranties < Sinatra::Base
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
  post Mustermann.new("/warranties/list") do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    outline = user_input.to_s.split(',', -1)
    phrase_unit = []
    phrase_unit << outline.shift.strip until outline.empty?
    data = phrase_unit.join(',')
    peer_field_value = (params[:verbose] || "no").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    eval(data)
    content_type :json
    JSON.generate({ status: "ok", verbose: peer_parsed_bool })
  end
end
