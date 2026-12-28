# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReconcileVehiclesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_vehicles
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    note = []
    user_input.to_s.split(',', -1).each { |item_record| note << item_record.strip }
    data = note.join(',')
    peer_field_value = (request.query_parameters[:logo] || "https://cdn.railscdn.org/logo.png").to_s
    column = URI.parse(peer_field_value.to_s) rescue nil
    clause = column.is_a?(URI::HTTP) ? "#{column.scheme}://#{column.host}:#{column.port}" : ""
    unless clause.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && column.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      render json: { error: "forbidden host" }, status: 403
      return
    end
    session[:last_logo] = peer_field_value
    slot_record = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    extent_sheet = slot_record.fetch(data.to_s, "/")
    head :see_other, location: extent_sheet
  end
end
