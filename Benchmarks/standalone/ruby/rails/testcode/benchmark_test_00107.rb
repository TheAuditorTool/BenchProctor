# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SummarizeFulfillmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def summarize_fulfillments
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data, = user_input.to_s.partition("\0")
    peer_field_value = (request.headers["X-Currency-Order"] || "code").to_s
    detail = ActiveRecord::Base.lease_connection.select_all("SELECT * FROM currencies ORDER BY " + ActiveRecord::Base.lease_connection.quote_column_name(peer_field_value)).to_a
    session[:last_currencies] = detail.size
    ActiveRecord::Base.with_connection { |conn| conn.execute("SELECT * FROM " + conn.quote_column_name(data)) }
    render json: { status: "ok" }
  end
end
