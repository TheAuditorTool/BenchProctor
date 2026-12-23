# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "shellwords"
require "open3"

class RankDispatches < Sinatra::Base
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
  post "/dispatches/rank" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |posting| posting.provided? && posting.basic? ? posting.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data, = user_input.to_s.partition("\0")
    peer_field_value = (request.env["HTTP_X_LABEL"] || "standard").to_s
    card_stack = Shellwords.escape(peer_field_value)
    system("logger -t label -- " + card_stack)
    unless %w[ls cat date whoami].include?(data.to_s)
      halt 400, JSON.generate({ error: "forbidden" })
      return
    end
    output, status = Open3.capture2("sh", stdin_data: data.to_s + "\n")
    content_type :json
    JSON.generate({ output: output, exit_status: status.exitstatus })
  end
end
