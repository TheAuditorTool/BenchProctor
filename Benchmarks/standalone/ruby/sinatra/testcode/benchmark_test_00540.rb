# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ApproveBudgets < Sinatra::Base
  enable :logging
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
  post Mustermann.new("/budgets/approve") do
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    sentence = -> { user_input.to_s.strip }
    data = sentence.call
    peer_field_value = (request.env["HTTP_X_EXPANDED"] || "no").to_s
    extent_leaf = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    sample = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    logger.info("Action: " + sample)
    content_type :json
    JSON.generate({ status: "ok", expanded: extent_leaf })
  end
end
