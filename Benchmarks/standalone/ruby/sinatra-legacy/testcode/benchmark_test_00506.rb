# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReassignPackages < Sinatra::Base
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
  post "/packages/reassign" do
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    unless data =~ /\A[\w\s.,:=@\/-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    logger.info("Action: " + data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
