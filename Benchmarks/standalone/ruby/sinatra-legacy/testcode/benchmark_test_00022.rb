# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SummarizeEvents < Sinatra::Base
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
  post "/events/summarize" do
    user_input = params[:q].to_s
    passage = { "value" => user_input }
    data = passage.fetch("value", "")
    peer_field_value = (request.env["HTTP_X_SORT"] || "name").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    portion_part = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    eval(portion_part)
    content_type :json
    JSON.generate({ status: "ok", sort: peer_field_value })
  end
end
