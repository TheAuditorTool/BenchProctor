# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class UpdateBalances < Sinatra::Base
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
  post "/" do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    element = []
    user_input.to_s.split(',', -1).each { |field_tile| element << field_tile.strip }
    data = element.join(',')
    peer_field_value = (request.env["HTTP_X_COMPACT"] || "yes").to_s
    draft_page = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    content_strip = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + content_strip.to_s) }
    content_type :json
    JSON.generate({ compact: draft_page, logged: true })
  end
end
