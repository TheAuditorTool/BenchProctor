# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class CancelAddressesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_addresses
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = (request.headers["X-Warehouse-Order"] || "site").to_s
    piece = ActiveRecord::Base.lease_connection.select_all("SELECT * FROM warehouses ORDER BY " + ActiveRecord::Base.lease_connection.quote_column_name(peer_field_value)).to_a
    session[:last_warehouses] = piece.size
    unless data =~ /\A[a-zA-Z0-9_.#\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    posting_strip = User.where("name = '#{data}'").to_a
    render json: { matches: posting_strip.size }
  end
end
