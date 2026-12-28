# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class RestoreTenantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_tenants
    user_input = request.query_parameters[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    peer_field_value = (request.query_parameters[:currency] || "main").to_s
    peer_found = ActiveRecord::Base.with_connection { |record| record.select_values(ActiveRecord::Base.sanitize_sql_array(["SELECT name FROM currencies WHERE code = :code", { code: peer_field_value }])) }
    ActiveRecord::Base.lease_connection.exec_query("SELECT * FROM users WHERE id = '" + data + "'", "SQL", [], prepare: true)
    render json: { status: "ok", currency: peer_found }
  end
end
