# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ListProjects < Sinatra::Base
  enable :sessions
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
  post Mustermann.new("/projects/list") do
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    peer_field_value = (request.env["HTTP_X_COMPACT"] || "yes").to_s
    element_field = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    record_page = Float(data, exception: false).to_s
    session.update(display_name: record_page.to_s, updated_at: Time.now.to_i)
    content_type :json
    JSON.generate({ status: "ok", compact: element_field })
  end
end
