# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class MergeDonationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_donations
    user_input = request.referer.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    peer_field_value = (request.query_parameters[:view] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    ActiveRecord::Base.lease_connection.exec_query("SELECT * FROM users ORDER BY " + ActiveRecord::Base.lease_connection.quote_column_name(data), "SQL", [], prepare: true)
    render json: { status: "ok", view: peer_field_value }
  end
end
