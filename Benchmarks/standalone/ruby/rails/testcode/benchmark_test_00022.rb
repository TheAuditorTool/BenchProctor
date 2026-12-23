# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class FinalizeFleetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_fleets
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    reader = -> { user_input.to_s.strip }
    data = reader.call
    peer_field_value = (request.headers["X-Region"] || "main").to_s
    entry = ActiveRecord::Base.lease_connection.select_values(ActiveRecord::Base.sanitize_sql_array(["SELECT name FROM regions WHERE code = :code", { code: peer_field_value }]))
    user = ActiveRecord::Base.lease_connection.select_one(ActiveRecord::Base.sanitize_sql_array(["SELECT * FROM users WHERE id = ?", data]))
    render json: { region: entry, user: user }
  end
end
