# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ReviewRentalsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def review_rentals
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data, = user_input.to_s.partition("\0")
    peer_field_value = request.query_parameters[:folder].to_s
    unless peer_field_value.empty?
      peer_held = ActiveRecord::Base.with_connection { |slot| slot.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT id FROM folders WHERE id = ? AND owner = ?", peer_field_value.to_i, session[:user].to_s])) }
      unless peer_held
        render json: { error: "forbidden" }, status: 403
        return
      end
      session[:last_folder] = peer_field_value.to_i
    end
    resource = ActiveRecord::Base.lease_connection.select_one(ActiveRecord::Base.sanitize_sql_array(["SELECT id, name, body FROM resources WHERE id = ?", data.to_s.to_i]))
    unless resource
      render json: { error: "not found" }, status: 404
      return
    end
    render json: { resource: resource }, status: 200
  end
end
