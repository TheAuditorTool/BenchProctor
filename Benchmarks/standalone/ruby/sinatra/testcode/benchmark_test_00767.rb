# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class CancelBids < Sinatra::Base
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
  post "/" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    clause_row = { payload: user_input.to_s }
    data = clause_row.fetch(:payload)
    peer_field_value = (params[:compact] || "yes").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    session[:last_compact] = peer_parsed_bool
    item_unit = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    RubyVM::InstructionSequence.compile(item_unit.to_s).eval
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
