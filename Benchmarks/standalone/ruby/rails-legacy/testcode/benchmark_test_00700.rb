# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ShowAssetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_assets
    user_input = request.user_agent.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    peer_field_value = (request.headers["X-Region"] || "main").to_s
    peer_found = ActiveRecord::Base.connection.select_values(ActiveRecord::Base.sanitize_sql_array(["SELECT name FROM regions WHERE code = :code", { code: peer_field_value }]))
    session[:last_region] = peer_found
    User.where(id: data).to_a
    render json: { status: "ok" }
  end
end
