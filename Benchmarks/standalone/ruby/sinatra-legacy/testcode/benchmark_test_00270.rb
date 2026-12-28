# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class MergeSuppliers < Sinatra::Base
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
  post Mustermann.new("/suppliers/merge") do
    user_input = params[:q].to_s
    data = "%s" % user_input
    peer_field_value = (request.env["HTTP_X_EXPANDED"] || "no").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    eval(data)
    content_type :json
    JSON.generate({ status: "ok", expanded: peer_parsed_bool })
  end
end
