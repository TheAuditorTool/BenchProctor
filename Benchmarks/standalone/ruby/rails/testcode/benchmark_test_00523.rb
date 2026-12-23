# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class CancelPeriodsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_periods
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = (request.headers["X-Warehouse-Order"] || "site").to_s
    sentence = ActiveRecord::Base.lease_connection.select_all("SELECT * FROM warehouses ORDER BY " + ActiveRecord::Base.lease_connection.quote_column_name(peer_field_value)).to_a
    session[:last_warehouses] = sentence.size
    draft_piece = User.where("name = '#{data}'").to_a
    render json: { matches: draft_piece.size }
  end
end
