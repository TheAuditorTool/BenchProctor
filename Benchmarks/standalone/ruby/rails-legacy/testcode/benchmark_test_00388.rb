# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TallyPartnersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_partners
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = sprintf("%s", user_input)
    peer_field_value = (request.headers["X-Currency"] || "main").to_s
    peer_found = ActiveRecord::Base.connection.select_values(ActiveRecord::Base.sanitize_sql_array(["SELECT name FROM currencies WHERE code = :code", { code: peer_field_value }]))
    matches = User.order(Arel.sql(User.connection.quote_column_name(data))).to_a
    render json: { currency: peer_found, matches: matches.size }
  end
end
