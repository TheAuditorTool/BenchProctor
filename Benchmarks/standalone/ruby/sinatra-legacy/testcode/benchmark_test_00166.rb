# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PublishPlans < Sinatra::Base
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
  post Mustermann.new("/plans/publish") do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    slot = user_input.to_s.split(',', -1)
    phrase_page = []
    phrase_page << slot.shift.strip until slot.empty?
    data = phrase_page.join(',')
    peer_field_value = (params[:verbose] || "no").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    eval(data)
    content_type :json
    JSON.generate({ status: "ok", verbose: peer_parsed_bool })
  end
end
