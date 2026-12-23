# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class FinalizeDeposits < Sinatra::Base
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
  post Mustermann.new("/deposits/finalize") do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    snapshot_group = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case snapshot_group
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    excerpt = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    eval(excerpt)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
