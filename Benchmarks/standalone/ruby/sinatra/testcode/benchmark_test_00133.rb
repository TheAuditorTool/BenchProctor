# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RescheduleStores < Sinatra::Base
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
  post "/stores/reschedule" do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    summary = []
    user_input.to_s.split(',', -1).each { |panel_field| summary << panel_field.strip }
    data = summary.join(',')
    peer_field_value = (request.env["HTTP_X_SORT"] || "name").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    chunk_batch = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    scope = Module.new
    result = scope.module_eval(chunk_batch.to_s)
    content_type :json
    JSON.generate({ sort: peer_field_value, result: result.to_s })
  end
end
